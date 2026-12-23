import * as THREE from 'three';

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

export class AreaManager {
  constructor(scene) {
    this.scene = scene;
    this.areaGroup = new THREE.Group();
    scene.add(this.areaGroup);

    // Preload Nushi's environment textures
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

    // Persistent moody lighting rig (early-2000s MGS / Ninja Gaiden hard shadows & sodium floodlights)
    this.hemi = new THREE.HemisphereLight(0x9fb2c8, 0x303338, 1.35);
    scene.add(this.hemi);

    this.moonLight = new THREE.DirectionalLight(0xd4e2f0, 2.25);
    this.moonLight.position.set(18, 34, 16);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 4;
    this.moonLight.shadow.camera.far = 95;
    const d = 32;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0005;
    scene.add(this.moonLight);

    this.rimLight = new THREE.DirectionalLight(0xd0e2f5, 2.05);
    this.rimLight.position.set(-22, 15, -24);
    scene.add(this.rimLight);

    // Falling Rain Streaks
    const rainCount = 620;
    const rainPositions = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 66;
      const ry = Math.random() * 26;
      const rz = (Math.random() - 0.5) * 66;
      const idx = i * 6;
      rainPositions[idx] = rx; rainPositions[idx + 1] = ry; rainPositions[idx + 2] = rz;
      rainPositions[idx + 3] = rx - 0.14; rainPositions[idx + 4] = ry - 0.95; rainPositions[idx + 5] = rz - 0.08;
    }
    this.rainGeo = new THREE.BufferGeometry();
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    this.rain = new THREE.LineSegments(
      this.rainGeo,
      new THREE.LineBasicMaterial({ color: 0xb8c4cc, transparent: true, opacity: 0.25 })
    );
    scene.add(this.rain);

    this.currentArea = 0;
    this.isLinear = false;
    this.pickups = [];
    this.colliders = [];
    this.fireFlames = [];
    this.fireLights = [];
    this.smokePuffs = [];
    this.emberPoints = null;
    this.emberData = null;
    this.weaponTemplates = {};
  }

  setWeaponTemplates(map) {
    this.weaponTemplates = map;
  }

  clearArea() {
    while (this.areaGroup.children.length > 0) {
      this.areaGroup.remove(this.areaGroup.children[0]);
    }
    this.pickups = [];
    this.colliders = [];
    this.fireFlames = [];
    this.fireLights = [];
    this.smokePuffs = [];
    this.emberPoints = null;
    this.emberData = null;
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
    return new THREE.MeshStandardMaterial(cfg);
  }

  getPlayerSpawn() {
    if (this.currentArea === 4) {
      return { x: 0, y: 0, z: 50, yaw: Math.PI };
    }
    return { x: 0, y: 0, z: 8, yaw: Math.PI };
  }

  getCorridorHalfWidth(z) {
    // Linear Ninja Gaiden town layout:
    // South entrance street (z: 24..56): half-width 7.6
    // Mid market square (z: -4..24): half-width 11.2
    // North alley & gate (z: -26..-4): half-width 7.2 (gate choke at z=-24 is +/-4.4 handled by colliders)
    // Forest clearing exit (z: -60..-26): half-width 16.5
    if (z < -26) return 16.5;
    if (z < -4) return 7.4;
    if (z < 24) return 11.2;
    return 7.6;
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
    // Clamp Z along the linear Burning Town -> Forest route
    if (pos.z > 54.0 - radius) pos.z = 54.0 - radius;
    if (pos.z < -57.5 + radius) pos.z = -57.5 + radius;

    // Clamp X to corridor walls
    const hw = this.getCorridorHalfWidth(pos.z) - radius;
    if (pos.x > hw) pos.x = hw;
    if (pos.x < -hw) pos.x = -hw;

    // Push out of solid AABB colliders (gate pillars, barricades, rubble, boulders)
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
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
          // Inside box: push along shallowest axis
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

  getBurningTownEncounters() {
    // Linear Ninja Gaiden style enemy placements from Town Entrance -> Market -> North Gate -> Forest Exit
    return [
      // Zone 1: Burning Town Entrance Street
      { arch: 'ninja', x: -2.4, z: 36, zone: 1 },
      { arch: 'ninja', x: 2.6, z: 34, zone: 1 },
      { arch: 'cyber_hound', x: 0.2, z: 29, zone: 1 },
      // Zone 2: Mid-Street Burning Market Square
      { arch: 'guard_g11', x: -4.2, z: 14, zone: 2 },
      { arch: 'guard_g11', x: 4.5, z: 12, zone: 2 },
      { arch: 'ninja', x: -1.5, z: 8, zone: 2 },
      { arch: 'sniper', x: 5.5, z: 3, zone: 2 },
      // Zone 3: Burning Alley & North Town Gate
      { arch: 'cyber_hound', x: -2.5, z: -10, zone: 3 },
      { arch: 'guard_rocket', x: 2.2, z: -15, zone: 3 },
      { arch: 'ninja', x: -1.0, z: -19, zone: 3 },
      // Zone 4: Forest Clearing Exit Ambush
      { arch: 'ninja', x: -5.5, z: -38, zone: 4 },
      { arch: 'guard_g11', x: 5.2, z: -40, zone: 4 },
      { arch: 'cyber_hound', x: 0.0, z: -43, zone: 4 },
      { arch: 'sniper', x: -3.0, z: -49, zone: 4 },
      { arch: 'reaper_elite', x: 1.5, z: -48, zone: 4 },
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
    for (let i = 0; i < 4; i++) {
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
    this.colliders.push({
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
    });
  }

  _addFireCluster(x, y, z, scale = 1.0, addLight = false, lightIntensity = 24) {
    const g = new THREE.Group();
    g.position.set(x, y, z);

    // Glowing coal/ember core at the base
    const coal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32 * scale, 0.42 * scale, 0.14 * scale, 8),
      new THREE.MeshStandardMaterial({
        color: 0x2a1008,
        emissive: 0xff4c10,
        emissiveIntensity: 1.4,
        roughness: 0.9,
      })
    );
    coal.position.y = 0.06 * scale;
    g.add(coal);

    // Soft additive fire halo sprite
    const haloMat = new THREE.SpriteMaterial({
      map: this.tex.fireGlow,
      color: 0xff7820,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.position.set(0, 0.65 * scale, 0);
    halo.scale.set(2.3 * scale, 2.5 * scale, 1);
    g.add(halo);
    this.fireFlames.push({
      mesh: halo,
      baseX: 0,
      baseY: 0.65 * scale,
      baseZ: 0,
      baseW: 2.3 * scale,
      baseH: 2.5 * scale,
      baseOpacity: 0.52,
      phase: Math.random() * Math.PI * 2,
      speed: 6.5 + Math.random() * 3.5,
    });

    // Layered animated licking flame sprites (no solid low-poly cones!)
    const layers = [
      { tex: this.tex.fireFlame, color: 0xff5a18, ox: -0.18, oy: 0.85, oz: 0.10, w: 1.35, h: 2.15, op: 0.86, spd: 9.2 },
      { tex: this.tex.fireFlame, color: 0xffa628, ox: 0.18,  oy: 0.95, oz: -0.10, w: 1.15, h: 1.95, op: 0.82, spd: 11.4 },
      { tex: this.tex.fireExp,   color: 0xffd864, ox: 0.0,   oy: 0.62, oz: 0.0,   w: 0.98, h: 1.35, op: 0.78, spd: 13.5 },
    ];
    for (const L of layers) {
      const mat = new THREE.SpriteMaterial({
        map: L.tex,
        color: L.color,
        transparent: true,
        opacity: L.op,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      const bx = L.ox * scale, by = L.oy * scale, bz = L.oz * scale;
      sp.position.set(bx, by, bz);
      sp.scale.set(L.w * scale, L.h * scale, 1);
      g.add(sp);
      this.fireFlames.push({
        mesh: sp,
        baseX: bx,
        baseY: by,
        baseZ: bz,
        baseW: L.w * scale,
        baseH: L.h * scale,
        baseOpacity: L.op,
        phase: Math.random() * Math.PI * 2,
        speed: L.spd + Math.random() * 2.5,
      });
    }

    // Rising billowing smoke sprites (real smoke textures, not solid dodecahedrons)
    for (let s = 0; s < 3; s++) {
      const sMat = new THREE.SpriteMaterial({
        map: s % 2 === 0 ? this.tex.smoke : this.tex.smoke2,
        color: 0x1b1615,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      const puff = new THREE.Sprite(sMat);
      puff.position.set(x, y + 1.4 + s * 1.6, z);
      puff.scale.setScalar(1.4 * scale);
      this.areaGroup.add(puff);
      this.smokePuffs.push({
        mesh: puff,
        originX: x + (Math.random() - 0.5) * 0.35 * scale,
        originY: y + 0.9 * scale,
        originZ: z + (Math.random() - 0.5) * 0.35 * scale,
        life: (s / 3) + Math.random() * 0.2,
        speed: 0.19 + Math.random() * 0.09,
        scale,
      });
    }

    this.areaGroup.add(g);

    if (addLight) {
      const pt = new THREE.PointLight(0xff6b22, lightIntensity, 24 * Math.max(1, scale * 0.85), 1.55);
      pt.position.set(x, y + 1.8 * scale, z);
      this.areaGroup.add(pt);
      this.fireLights.push({
        light: pt,
        baseIntensity: lightIntensity,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  _addBurningBuilding(x, z, w, h, d, facingSign, mats, fireIntensity = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);

    const baseH = 0.82;
    const floor1H = h * 0.52;
    const floor2H = h * 0.48;
    const overhang = 0.42;

    // 1. Heavy stone foundation plinth + street-facing stone steps
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, baseH, d + 0.35), mats.stone);
    plinth.position.y = baseH * 0.5;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    g.add(plinth);

    const stepX = facingSign * (w * 0.5 + 0.42);
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.36, 2.3), mats.stone);
    step.position.set(stepX, 0.18, 0);
    step.receiveShadow = true;
    g.add(step);

    // 2. Ground-floor weathered timber walls
    const lowerWalls = new THREE.Mesh(new THREE.BoxGeometry(w, floor1H, d), mats.woodWeathered);
    lowerWalls.position.y = baseH + floor1H * 0.5;
    lowerWalls.castShadow = true;
    lowerWalls.receiveShadow = true;
    g.add(lowerWalls);

    // 3. Jettied upper-story soot-stained plaster walls (classic timber-and-plaster village house)
    const upperW = w + overhang;
    const upperD = d + 0.25;
    const upperWalls = new THREE.Mesh(new THREE.BoxGeometry(upperW, floor2H, upperD), mats.plaster);
    upperWalls.position.set(facingSign * overhang * 0.35, baseH + floor1H + floor2H * 0.5, 0);
    upperWalls.castShadow = true;
    upperWalls.receiveShadow = true;
    g.add(upperWalls);

    // Horizontal jetty belt beam & underside corbel brackets
    const beltBeam = new THREE.Mesh(new THREE.BoxGeometry(upperW + 0.35, 0.30, upperD + 0.35), mats.woodCharred);
    beltBeam.position.set(facingSign * overhang * 0.35, baseH + floor1H, 0);
    beltBeam.castShadow = true;
    g.add(beltBeam);

    const face1X = facingSign * (w * 0.5 + 0.04);
    const face2X = facingSign * (upperW * 0.5 + overhang * 0.35 + 0.04);
    for (let bz = -d * 0.38; bz <= d * 0.39; bz += d * 0.25) {
      const corbel = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 0.22), mats.woodCharred);
      corbel.position.set(facingSign * (w * 0.5 + 0.14), baseH + floor1H - 0.18, bz);
      g.add(corbel);
    }

    // Exposed vertical timber studs & corner posts (both stories)
    const post1Geo = new THREE.BoxGeometry(0.32, floor1H + 0.15, 0.32);
    const post2Geo = new THREE.BoxGeometry(0.28, floor2H + 0.15, 0.28);
    for (const sz of [-d * 0.48, -d * 0.16, d * 0.16, d * 0.48]) {
      const p1 = new THREE.Mesh(post1Geo, mats.woodCharred);
      p1.position.set(facingSign * (w * 0.5 - 0.04), baseH + floor1H * 0.5, sz);
      g.add(p1);
      const p2 = new THREE.Mesh(post2Geo, mats.woodCharred);
      p2.position.set(face2X - facingSign * 0.06, baseH + floor1H + floor2H * 0.5, sz);
      g.add(p2);
    }
    // Back corner posts
    for (const sz of [-d * 0.48, d * 0.48]) {
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.34, h + 0.2, 0.34), mats.woodCharred);
      bp.position.set(-facingSign * (w * 0.5 - 0.05), baseH + h * 0.5, sz);
      g.add(bp);
    }
    // Diagonal timber bracing on upper facade ends
    for (const sz of [-d * 0.33, d * 0.33]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, floor2H * 0.92, 0.18), mats.woodCharred);
      brace.position.set(face2X - facingSign * 0.02, baseH + floor1H + floor2H * 0.5, sz);
      brace.rotation.x = sz < 0 ? 0.52 : -0.52;
      g.add(brace);
    }

    // 4. Recessed doorway with timber frame, ajar door plank & pitched porch awning
    const doorH = Math.min(2.15, floor1H - 0.32);
    const doorW = 1.45;
    const doorBack = new THREE.Mesh(
      new THREE.PlaneGeometry(doorW, doorH),
      new THREE.MeshBasicMaterial({ color: 0x260903 })
    );
    doorBack.position.set(face1X, baseH + doorH * 0.5, 0);
    doorBack.rotation.y = facingSign > 0 ? Math.PI / 2 : -Math.PI / 2;
    g.add(doorBack);

    const doorEmber = new THREE.Mesh(
      new THREE.PlaneGeometry(doorW * 0.86, doorH * 0.55),
      new THREE.MeshBasicMaterial({ color: 0xd9480f, transparent: true, opacity: 0.72 })
    );
    doorEmber.position.set(face1X + facingSign * 0.02, baseH + doorH * 0.34, 0);
    doorEmber.rotation.y = facingSign > 0 ? Math.PI / 2 : -Math.PI / 2;
    g.add(doorEmber);

    // Timber door jambs & lintel
    for (const dz of [-doorW * 0.52, doorW * 0.52]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.24, doorH + 0.15, 0.20), mats.woodCharred);
      jamb.position.set(face1X + facingSign * 0.06, baseH + doorH * 0.5, dz);
      g.add(jamb);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.24, doorW + 0.55), mats.woodCharred);
    lintel.position.set(face1X + facingSign * 0.08, baseH + doorH + 0.08, 0);
    g.add(lintel);

    // Half-broken wooden door swung ajar
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.10, doorH * 0.94, doorW * 0.55), mats.woodWeathered);
    doorLeaf.position.set(face1X + facingSign * 0.26, baseH + doorH * 0.47, -doorW * 0.34);
    doorLeaf.rotation.y = facingSign * 0.65;
    g.add(doorLeaf);

    // Overhanging wooden porch awning above doorway
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, doorW + 1.15), mats.woodCharred);
    awning.position.set(face1X + facingSign * 0.52, baseH + doorH + 0.32, 0);
    awning.rotation.z = -facingSign * 0.28;
    awning.castShadow = true;
    g.add(awning);

    // 5. Mullioned & shuttered windows (deep timber frames + lattice bars + open shutters + warm interior firelight)
    const addFramedWindow = (fx, wy, wz, winW, winH, lit) => {
      const rotY = facingSign > 0 ? Math.PI / 2 : -Math.PI / 2;
      // Dark/warm interior pane recessed inside frame
      const paneMat = new THREE.MeshBasicMaterial({ color: lit ? 0xc8430c : 0x161214 });
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), paneMat);
      pane.position.set(fx + facingSign * 0.01, wy, wz);
      pane.rotation.y = rotY;
      g.add(pane);

      if (lit) {
        const innerGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(winW * 0.72, winH * 0.58),
          new THREE.MeshBasicMaterial({ color: 0xff8c24, transparent: true, opacity: 0.78 })
        );
        innerGlow.position.set(fx + facingSign * 0.025, wy - winH * 0.08, wz);
        innerGlow.rotation.y = rotY;
        g.add(innerGlow);
      }

      // Outer wooden frame (sill, header, sides)
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, winW + 0.36), mats.woodCharred);
      sill.position.set(fx + facingSign * 0.08, wy - winH * 0.5 - 0.05, wz);
      g.add(sill);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, winW + 0.30), mats.woodCharred);
      head.position.set(fx + facingSign * 0.06, wy + winH * 0.5 + 0.05, wz);
      g.add(head);
      for (const sz of [-1, 1]) {
        const sidePost = new THREE.Mesh(new THREE.BoxGeometry(0.20, winH + 0.12, 0.13), mats.woodCharred);
        sidePost.position.set(fx + facingSign * 0.05, wy, wz + sz * (winW * 0.5 + 0.04));
        g.add(sidePost);
      }

      // Wooden cross-mullions / lattice bars across the pane
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, winH, 0.08), mats.woodCharred);
      vBar.position.set(fx + facingSign * 0.06, wy, wz);
      g.add(vBar);
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, winW), mats.woodCharred);
      hBar.position.set(fx + facingSign * 0.06, wy, wz);
      g.add(hBar);

      // Angled weathered-wood shutters on both sides
      for (const sz of [-1, 1]) {
        const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.08, winH * 0.96, winW * 0.46), mats.woodWeathered);
        shutter.position.set(fx + facingSign * 0.14, wy, wz + sz * (winW * 0.72));
        shutter.rotation.y = facingSign * sz * 0.38;
        g.add(shutter);
      }
    };

    // Upper-floor shuttered windows
    addFramedWindow(face2X, baseH + floor1H + floor2H * 0.52, -d * 0.28, 1.15, 0.95, true);
    addFramedWindow(face2X, baseH + floor1H + floor2H * 0.52,  d * 0.28, 1.15, 0.95, fireIntensity > 1.05);
    // Ground-floor flanking window
    addFramedWindow(face1X, baseH + floor1H * 0.54, d * 0.30, 1.05, 0.85, true);

    // 6. Steep pitched Ninja Gaiden village roof with overhanging eaves, gable & iron ridge
    const roofSlope = 0.50;
    const roofSlabW = upperW * 0.72;
    const roofY = baseH + h + 0.95;
    const roofGeo = new THREE.BoxGeometry(roofSlabW, 0.26, upperD + 1.45);
    const roofL = new THREE.Mesh(roofGeo, mats.woodCharred);
    roofL.position.set(facingSign * overhang * 0.35 - upperW * 0.27, roofY, 0);
    roofL.rotation.z = roofSlope;
    roofL.castShadow = true;
    g.add(roofL);

    const roofR = new THREE.Mesh(roofGeo, mats.woodCharred);
    roofR.position.set(facingSign * overhang * 0.35 + upperW * 0.27, roofY, 0);
    roofR.rotation.z = -roofSlope;
    roofR.castShadow = true;
    g.add(roofR);

    // Exposed roof eave rafters along the street edge
    for (let rz = -d * 0.44; rz <= d * 0.45; rz += 1.45) {
      const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.15, 0.15), mats.woodCharred);
      rafter.position.set(face2X + facingSign * 0.38, baseH + h + 0.12, rz);
      rafter.rotation.z = -facingSign * roofSlope;
      g.add(rafter);
    }

    // Heavy iron-capped ridge beam with subtle upturned village finials
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, upperD + 1.85), mats.metalWorn);
    ridge.position.set(facingSign * overhang * 0.35, baseH + h + 1.80, 0);
    g.add(ridge);
    for (const sz of [-1, 1]) {
      const finial = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.58, 0.45), mats.metalWorn);
      finial.position.set(facingSign * overhang * 0.35, baseH + h + 2.02, sz * (upperD * 0.5 + 0.85));
      finial.rotation.x = sz * -0.25;
      g.add(finial);
    }

    this.areaGroup.add(g);

    // 7. Animated sprite fires erupting from roof breach & upper window/eave
    if (fireIntensity > 0) {
      this._addFireCluster(
        x + facingSign * (w * 0.28),
        baseH + h + 0.55,
        z + (Math.random() - 0.5) * d * 0.35,
        1.25 * fireIntensity,
        false
      );
      this._addFireCluster(
        x + facingSign * (w * 0.55),
        baseH + floor1H + 0.35,
        z - d * 0.28,
        0.78 * fireIntensity,
        false
      );
    }
  }

  _buildBurningTown() {
    this.isLinear = true;

    // Dark gritty burning-village atmosphere (early-2000s Ninja Gaiden feel)
    this.scene.background = new THREE.Color(0x0d0707);
    this.scene.fog = new THREE.FogExp2(0x160c0a, 0.0145);
    this.hemi.color.setHex(0x7c6460);
    this.hemi.groundColor.setHex(0x281510);
    this.hemi.intensity = 1.25;
    this.moonLight.color.setHex(0xc4b0a2);
    this.moonLight.intensity = 1.75;

    // Approved AI-generated PBR materials (gritty dark tuning so firelight pops)
    const mats = {
      stoneRoad: this._makePbrMat('stone', 4, 24, { roughness: 0.86, color: 0x908882 }),
      stone: this._makePbrMat('stone', 2, 2, { roughness: 0.90, color: 0x827b75 }),
      dirt: this._makePbrMat('dirt_packed', 10, 24, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x624e3e }),
      forestTrail: this._makePbrMat('dirt_packed', 3, 8, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x6d5642 }),
      forestFloor: this._makePbrMat('foliage_forest_floor', 14, 14, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x6f8562 }),
      woodCharred: this._makePbrMat('wood_charred', 2, 2, { roughness: 0.92, color: 0x7c6f68 }),
      woodWeathered: this._makePbrMat('wood_weathered', 2, 2, { roughness: 0.88, color: 0x8c7c6c }),
      plaster: this._makePbrMat('stone', 3, 2, { roughness: 0.95, color: 0x5b5046 }),
      metalWorn: this._makePbrMat('metal_worn', 2, 2, { roughness: 0.56, metalness: 0.68, color: 0x989694 }),
    };

    // 1. GROUND LAYERS: Dark dirt verge -> Stone main street -> Woodland forest floor beyond North Gate
    const townDirt = new THREE.Mesh(new THREE.PlaneGeometry(48, 86), mats.dirt);
    townDirt.rotation.x = -Math.PI / 2;
    townDirt.position.set(0, -0.04, 19);
    townDirt.receiveShadow = true;
    this.areaGroup.add(townDirt);

    // Main stone cobblestone street running from South Gate (z=+58) to North Gate (z=-24)
    const stoneRoad = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 82), mats.stoneRoad);
    stoneRoad.rotation.x = -Math.PI / 2;
    stoneRoad.position.set(0, 0.0, 17.0);
    stoneRoad.receiveShadow = true;
    this.areaGroup.add(stoneRoad);

    // Stone curbs & timber village fences lining the main street
    for (const side of [-1, 1]) {
      const curb1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, 34), mats.stone);
      curb1.position.set(side * 5.6, 0.12, 41);
      curb1.receiveShadow = true;
      this.areaGroup.add(curb1);

      const curb2 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, 21), mats.stone);
      curb2.position.set(side * 5.6, 0.12, -13.5);
      curb2.receiveShadow = true;
      this.areaGroup.add(curb2);

      // Low wooden village fence rails along south & north street verges
      for (const [zStart, zEnd] of [[28, 50], [-20, -6]]) {
        const len = zEnd - zStart;
        const midZ = (zStart + zEnd) * 0.5;
        for (const ry of [0.42, 0.82]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, len), mats.woodWeathered);
          rail.position.set(side * 6.3, ry, midZ);
          this.areaGroup.add(rail);
        }
        for (let fz = zStart; fz <= zEnd; fz += 3.2) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.05, 0.18), mats.woodCharred);
          post.position.set(side * 6.3, 0.52, fz);
          post.castShadow = true;
          this.areaGroup.add(post);
        }
      }
    }

    // Forest floor clearing beyond the North Town Gate (z = -24 to -76)
    const forestFloor = new THREE.Mesh(new THREE.PlaneGeometry(66, 56), mats.forestFloor);
    forestFloor.rotation.x = -Math.PI / 2;
    forestFloor.position.set(0, -0.01, -51.5);
    forestFloor.receiveShadow = true;
    this.areaGroup.add(forestFloor);

    // Organic segmented dirt woodland trail leading out of the North Gate into the trees
    const trailSegs = [
      { x: 0.0,  z: -27.5, w: 4.4, d: 8.5, rot: 0.0 },
      { x: -0.3, z: -34.5, w: 3.6, d: 8.5, rot: 0.08 },
      { x: -0.6, z: -41.5, w: 3.2, d: 8.5, rot: 0.04 },
      { x: -0.2, z: -48.5, w: 2.9, d: 8.5, rot: -0.08 },
      { x: 0.3,  z: -55.0, w: 2.6, d: 8.0, rot: -0.05 },
    ];
    for (const seg of trailSegs) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(seg.w, seg.d), mats.forestTrail);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = seg.rot;
      p.position.set(seg.x, 0.012, seg.z);
      p.receiveShadow = true;
      this.areaGroup.add(p);
    }

    // 2. SOUTH TOWN ENTRANCE GATE (behind player at z = +56)
    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 6.2, 1.4), mats.woodCharred);
      p.position.set(side * 5.2, 3.1, 55.5);
      p.castShadow = true;
      this.areaGroup.add(p);
      const wall = new THREE.Mesh(new THREE.BoxGeometry(8, 3.4, 1.2), mats.stone);
      wall.position.set(side * 9.8, 1.7, 55.5);
      wall.castShadow = true;
      this.areaGroup.add(wall);
    }
    const southLintel = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.85, 1.6), mats.woodCharred);
    southLintel.position.set(0, 5.9, 55.5);
    southLintel.castShadow = true;
    this.areaGroup.add(southLintel);

    // 3. DETAILED TIMBER-AND-PLASTER BURNING BUILDINGS LINING BOTH SIDES
    // South Street (z = 48..26)
    this._addBurningBuilding(-11.8, 45, 7.0, 5.0, 9.5, 1, mats, 1.05);
    this._addBurningBuilding(11.8, 44, 7.0, 4.6, 9.0, -1, mats, 0.95);
    this._addBurningBuilding(-11.6, 33, 6.8, 5.6, 9.8, 1, mats, 1.15);
    this._addBurningBuilding(11.6, 32, 6.8, 5.2, 9.2, -1, mats, 1.10);

    // Mid-Town Market Square (z = 22..-4)
    this._addBurningBuilding(-15.5, 16, 7.2, 5.8, 10.5, 1, mats, 1.15);
    this._addBurningBuilding(15.5, 15, 7.2, 5.4, 10.0, -1, mats, 1.05);
    this._addBurningBuilding(-15.8, 3, 7.6, 6.2, 11.0, 1, mats, 1.20);
    this._addBurningBuilding(15.8, 2, 7.6, 5.0, 10.5, -1, mats, 1.10);

    // North Burning Alley (z = -6..-22)
    this._addBurningBuilding(-11.4, -12, 6.8, 5.4, 10.2, 1, mats, 1.15);
    this._addBurningBuilding(11.4, -13, 6.8, 5.8, 10.2, -1, mats, 1.10);

    // Collapsed burning overhead rafter spanning the north alley at z = -11
    const fallenBeam = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.52, 0.60), mats.woodCharred);
    fallenBeam.position.set(0, 4.7, -11);
    fallenBeam.rotation.z = 0.08;
    fallenBeam.castShadow = true;
    this.areaGroup.add(fallenBeam);
    this._addFireCluster(-2.4, 4.6, -11, 0.85, false);
    this._addFireCluster(2.6, 4.9, -11, 0.80, false);

    // 4. RICH STREET PROPS: BROKEN CARTS, BARREL CLUSTERS, TIMBER BARRICADES, ROOFED WELL, BRAZIERS
    const addBrokenCart = (x, z, rotY = 0, burning = true) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      // Tilted planked cart bed
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.18, 1.35), mats.woodWeathered);
      bed.position.set(0, 0.56, 0);
      bed.rotation.z = 0.16;
      bed.castShadow = true;
      bed.receiveShadow = true;
      g.add(bed);
      // Side rails & shafts
      for (const sz of [-0.62, 0.62]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.42, 0.10), mats.woodCharred);
        side.position.set(0, 0.82, sz);
        side.rotation.z = 0.16;
        g.add(side);
      }
      // Spoked wooden wheels (one upright, one broken flat beside it)
      const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.07, 6, 12), mats.woodWeathered);
      wheelRim.position.set(-0.3, 0.48, 0.76);
      g.add(wheelRim);
      for (let sp = 0; sp < 4; sp++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.06), mats.woodCharred);
        spoke.position.set(-0.3, 0.48, 0.76);
        spoke.rotation.z = (sp * Math.PI) / 4;
        g.add(spoke);
      }
      const fallenWheel = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 12), mats.woodWeathered);
      fallenWheel.position.set(0.95, 0.08, -0.78);
      fallenWheel.rotation.x = Math.PI / 2;
      g.add(fallenWheel);
      // Cargo crate on cart
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.72, 0.85), mats.woodWeathered);
      crate.position.set(-0.4, 0.96, 0);
      crate.rotation.set(0.08, 0.35, 0.15);
      crate.castShadow = true;
      g.add(crate);
      this.areaGroup.add(g);
      this._addColliderBox(x, z, 2.5, 1.5);
      if (burning) this._addFireCluster(x, 0.85, z, 0.72, false);
    };

    const addBarrelCluster = (x, z, rotY = 0) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      const makeBarrel = (bx, by, bz, tipped = false) => {
        const bg = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.95, 10), mats.woodWeathered);
        body.castShadow = true;
        body.receiveShadow = true;
        bg.add(body);
        for (const hy of [-0.28, 0.28]) {
          const hoop = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 0.07, 10), mats.metalWorn);
          hoop.position.y = hy;
          bg.add(hoop);
        }
        bg.position.set(bx, by, bz);
        if (tipped) { bg.rotation.z = Math.PI / 2; bg.rotation.y = 0.55; }
        g.add(bg);
      };
      makeBarrel(-0.35, 0.48, 0, false);
      makeBarrel(0.38, 0.48, -0.22, false);
      makeBarrel(0.22, 0.36, 0.58, true);
      this.areaGroup.add(g);
      this._addColliderBox(x, z, 1.6, 1.5);
    };

    const addBarricade = (x, z, rotY = 0, burning = true) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      // Stacked timber planks + angled chevaux-de-frise stakes
      for (const py of [0.28, 0.68]) {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.26, 0.26), mats.woodCharred);
        plank.position.set(0, py, 0);
        plank.castShadow = true;
        plank.receiveShadow = true;
        g.add(plank);
      }
      for (const sx of [-1.0, 0.0, 1.0]) {
        const stake = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.25, 0.18), mats.woodWeathered);
        stake.position.set(sx, 0.54, 0.14);
        stake.rotation.x = 0.32;
        stake.castShadow = true;
        g.add(stake);
      }
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.78, 0.82), mats.woodWeathered);
      crate.position.set(0.85, 0.39, -0.35);
      crate.rotation.y = 0.24;
      crate.castShadow = true;
      g.add(crate);
      this.areaGroup.add(g);
      this._addColliderBox(x, z, 2.5, 1.2);
      if (burning) this._addFireCluster(x - 0.3, 0.72, z, 0.74, false);
    };

    addBrokenCart(-4.6, 39, 0.32, true);
    addBarrelCluster(4.9, 41, 0.4);
    addBarricade(4.8, 28, -0.22, true);
    addBarrelCluster(-5.1, 25, -0.5);
    addBrokenCart(-7.4, 11, 0.48, true);
    addBarricade(7.4, 6, -0.28, true);
    addBarrelCluster(6.2, 16, 0.8);
    addBarricade(-4.5, -7, 0.18, true);
    addBarrelCluster(4.8, -14, -0.3);

    // Detailed Stone Village Well with timber roof in the mid-town market square
    const wellGroup = new THREE.Group();
    wellGroup.position.set(-4.4, 0, 1.5);
    const wellBase = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.52, 1.05, 12), mats.stone);
    wellBase.position.y = 0.525;
    wellBase.castShadow = true;
    wellBase.receiveShadow = true;
    wellGroup.add(wellBase);
    const wellRim = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.16, 8, 16), mats.stone);
    wellRim.rotation.x = Math.PI / 2;
    wellRim.position.y = 1.05;
    wellGroup.add(wellRim);
    const wellPit = new THREE.Mesh(
      new THREE.CircleGeometry(1.12, 12),
      new THREE.MeshBasicMaterial({ color: 0x050608 })
    );
    wellPit.rotation.x = -Math.PI / 2;
    wellPit.position.y = 1.02;
    wellGroup.add(wellPit);
    for (const sx of [-1.15, 1.15]) {
      const wPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), mats.woodCharred);
      wPost.position.set(sx, 2.05, 0);
      wPost.castShadow = true;
      wellGroup.add(wPost);
    }
    const windlass = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 2.2, 8), mats.woodWeathered);
    windlass.rotation.z = Math.PI / 2;
    windlass.position.y = 1.95;
    wellGroup.add(windlass);
    for (const sr of [-1, 1]) {
      const wRoof = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.14, 1.35), mats.woodCharred);
      wRoof.position.set(0, 3.35, sr * 0.48);
      wRoof.rotation.x = sr * 0.48;
      wRoof.castShadow = true;
      wellGroup.add(wRoof);
    }
    this.areaGroup.add(wellGroup);
    this._addColliderBox(-4.4, 1.5, 2.8, 2.8);

    // Forged iron fire braziers & dynamic firelights down the burning street (flanking North Gate, never blocking road)
    const fireLightSpots = [
      { x: -5.4, z: 46, inten: 26 },
      { x: 5.4, z: 34, inten: 28 },
      { x: -7.5, z: 18, inten: 30 },
      { x: 7.5, z: 8, inten: 30 },
      { x: -5.4, z: -6, inten: 26 },
      { x: 5.4, z: -18, inten: 26 },
      { x: -4.2, z: -23.4, inten: 22 },
      { x: 4.2, z: -23.4, inten: 22 },
    ];
    for (const sp of fireLightSpots) {
      const bg = new THREE.Group();
      bg.position.set(sp.x, 0, sp.z);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.28, 0.36, 8), mats.metalWorn);
      bowl.position.y = 0.86;
      bowl.castShadow = true;
      bg.add(bowl);
      for (let lg = 0; lg < 3; lg++) {
        const ang = (lg / 3) * Math.PI * 2;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.92, 5), mats.metalWorn);
        leg.position.set(Math.cos(ang) * 0.28, 0.44, Math.sin(ang) * 0.28);
        leg.rotation.z = Math.cos(ang) * 0.16;
        leg.rotation.x = -Math.sin(ang) * 0.16;
        bg.add(leg);
      }
      this.areaGroup.add(bg);
      this._addFireCluster(sp.x, 0.96, sp.z, 0.92, true, sp.inten);
    }

    // 5. NORTH TOWN GATE (z = -24) — TRANSITION INTO MISTWOOD FOREST
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.0, 7.0, 2.2), mats.stone);
      pillar.position.set(side * 5.6, 3.5, -24);
      pillar.castShadow = true;
      this.areaGroup.add(pillar);
      this._addColliderBox(side * 5.6, -24, 2.1, 2.3);

      // Broken timber gate door swung open into the forest
      const gateDoor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.2, 2.4), mats.woodWeathered);
      gateDoor.position.set(side * 4.4, 2.1, -25.1);
      gateDoor.rotation.y = side * -0.45;
      gateDoor.castShadow = true;
      this.areaGroup.add(gateDoor);

      // Palisade timber wall extending outward from the gate
      const palisade = new THREE.Mesh(new THREE.BoxGeometry(14, 4.4, 1.2), mats.woodCharred);
      palisade.position.set(side * 13.5, 2.2, -24);
      palisade.castShadow = true;
      this.areaGroup.add(palisade);
      this._addColliderBox(side * 13.5, -24, 14, 1.5);
    }
    const northArch = new THREE.Mesh(new THREE.BoxGeometry(14.5, 1.1, 2.0), mats.woodCharred);
    northArch.position.set(0, 6.7, -24);
    northArch.castShadow = true;
    this.areaGroup.add(northArch);
    this._addFireCluster(-4.8, 7.1, -24, 1.15, false);
    this._addFireCluster(4.8, 7.1, -24, 1.15, false);

    // 6. DENSE MOONLIT FOREST EXIT CLEARING (z = -25 to -66)
    const barkMat = new THREE.MeshStandardMaterial({
      map: this.tex.treeBark,
      roughness: 0.94,
      color: 0x7c7066,
    });
    const canopyMatA = new THREE.MeshStandardMaterial({ color: 0x15291c, roughness: 0.95 });
    const canopyMatB = new THREE.MeshStandardMaterial({ color: 0x1c3423, roughness: 0.95 });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x1b3020, roughness: 0.96, side: THREE.DoubleSide });
    const mossyRockMat = new THREE.MeshStandardMaterial({ map: this.tex.mossyRock, roughness: 0.92, color: 0x7a8578 });

    const addForestTree = (tx, tz, scale = 1.0, addCol = false) => {
      const h = (8.5 + (Math.abs(Math.sin(tx * 1.7 + tz)) * 4.5)) * scale;
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26 * scale, 0.56 * scale, h, 8),
        barkMat
      );
      trunk.position.set(tx, h * 0.5, tz);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      this.areaGroup.add(trunk);

      // Flared root buttresses
      const rootBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.50 * scale, 0.88 * scale, 1.1 * scale, 7),
        barkMat
      );
      rootBase.position.set(tx, 0.55 * scale, tz);
      this.areaGroup.add(rootBase);

      // 4-tier dark nocturnal evergreen pine boughs starting low enough to frame eye-level view
      for (let tier = 0; tier < 4; tier++) {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry((2.85 - tier * 0.50) * scale, (3.0 - tier * 0.32) * scale, 7),
          tier % 2 === 0 ? canopyMatA : canopyMatB
        );
        cone.position.set(tx, h * 0.23 + tier * 1.42 * scale, tz);
        cone.rotation.y = tier * 0.85;
        cone.castShadow = true;
        this.areaGroup.add(cone);
      }
      if (addCol) this._addColliderBox(tx, tz, 1.15 * scale, 1.15 * scale);
    };

    // Dense forest trees framing the trail immediately past the North Gate
    const treeCoords = [
      // Near-gate flanking woods (immediately visible bark trunks & pine boughs!)
      [-5.8, -28.0, 0.92, true], [5.8, -28.5, 0.88, true],
      [-9.5, -29.5, 1.15], [9.8, -30.0, 1.12],
      [-6.6, -34.2, 0.98, true], [6.4, -34.8, 0.95, true],
      [-12.5, -35.5, 1.25], [12.5, -36.0, 1.22],
      // Mid-clearing woods
      [-7.8, -40.5, 1.08, true], [7.6, -41.0, 1.10, true],
      [-14.5, -42.5, 1.30], [14.5, -43.0, 1.25],
      [-9.2, -47.5, 1.18, true], [8.8, -48.0, 1.15, true],
      [-16.5, -49.0, 1.32], [16.5, -49.5, 1.30],
      // Deep north forest treeline
      [-13.5, -56.0, 1.30], [13.5, -56.0, 1.28],
      [-8.2, -59.5, 1.32], [8.2, -59.5, 1.30],
      [-3.8, -62.5, 1.38], [4.0, -62.5, 1.35], [0.2, -64.5, 1.45],
      [-18.5, -33.0, 1.35], [18.5, -34.0, 1.32],
      [-19.5, -55.0, 1.35], [19.5, -55.0, 1.35],
    ];
    for (const [tx, tz, sc, col] of treeCoords) {
      addForestTree(tx, tz, sc, Boolean(col));
    }

    // Low evergreen pine saplings & woodland ferns along the forest trail edges (no smooth oval blobs!)
    const saplingSpots = [
      [-4.6, -30.5, 0.72], [4.8, -31.2, 0.68], [-5.2, -37.5, 0.78], [5.0, -38.8, 0.74],
      [-6.2, -44.8, 0.82], [6.0, -45.5, 0.78], [-4.8, -53.5, 0.85], [5.2, -54.2, 0.80],
    ];
    for (const [bx, bz, sc] of saplingSpots) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * sc, 0.14 * sc, 1.2 * sc, 6), barkMat);
      st.position.set(bx, 0.6 * sc, bz);
      this.areaGroup.add(st);
      for (let t = 0; t < 2; t++) {
        const c = new THREE.Mesh(
          new THREE.ConeGeometry((1.25 - t * 0.35) * sc, (1.45 - t * 0.2) * sc, 6),
          t === 0 ? canopyMatA : canopyMatB
        );
        c.position.set(bx, (1.05 + t * 0.85) * sc, bz);
        c.rotation.y = bx + t;
        this.areaGroup.add(c);
      }
    }

    // Fallen bark-textured log beside the forest path
    const fallenLog = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 4.4, 8), barkMat);
    fallenLog.rotation.z = Math.PI / 2;
    fallenLog.rotation.y = 0.28;
    fallenLog.position.set(6.4, 0.34, -33.2);
    fallenLog.castShadow = true;
    fallenLog.receiveShadow = true;
    this.areaGroup.add(fallenLog);

    // Dead-tree silhouettes & jagged mossy boulders
    const deadTreeMat = new THREE.MeshStandardMaterial({
      map: this.tex.deadTree,
      transparent: true,
      alphaTest: 0.35,
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    for (const [dx, dz] of [[-11.5, -31.5], [11.8, -37.0], [-8.5, -54.0], [9.0, -55.0]]) {
      const dt = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 9.0), deadTreeMat);
      dt.position.set(dx, 4.4, dz);
      dt.rotation.y = Math.atan2(-dx, -dz - 40);
      this.areaGroup.add(dt);
    }

    for (const [rx, rz, rad] of [[-6.8, -33.0, 1.15], [7.6, -39.5, 1.35], [-7.5, -51.5, 1.45], [7.8, -53.0, 1.30]]) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), mossyRockMat);
      rock.position.set(rx, rad * 0.48, rz);
      rock.rotation.set(0.2, rx, 0.15);
      rock.scale.set(1.25, 0.78, 1.05);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.areaGroup.add(rock);
      this._addColliderBox(rx, rz, rad * 1.7, rad * 1.6);
    }

    // Far north forest treeline backdrop so the horizon reads as deep woods
    const forestWall = new THREE.Mesh(
      new THREE.CylinderGeometry(34, 34, 22, 24, 1, true, Math.PI * 0.65, Math.PI * 0.70),
      new THREE.MeshBasicMaterial({ map: this.tex.forestBackdrop, side: THREE.BackSide, color: 0x3b4d5c })
    );
    forestWall.position.set(0, 9.5, -42);
    this.areaGroup.add(forestWall);

    // Cool moonlit blue-silver fill lights in the forest clearing
    const forestMoon1 = new THREE.PointLight(0x6ea6dc, 36, 42, 1.30);
    forestMoon1.position.set(0, 12, -38);
    this.areaGroup.add(forestMoon1);

    const forestMoon2 = new THREE.PointLight(0x5288c4, 28, 38, 1.35);
    forestMoon2.position.set(-6, 9, -52);
    this.areaGroup.add(forestMoon2);

    // 7. RISING EMBER SPARKS ACROSS THE BURNING TOWN
    const emberCount = 220;
    const emberPos = new Float32Array(emberCount * 3);
    const emberData = [];
    for (let i = 0; i < emberCount; i++) {
      const ex = (Math.random() - 0.5) * 26;
      const ey = Math.random() * 14;
      const ez = -25 + Math.random() * 80;
      emberPos[i * 3] = ex;
      emberPos[i * 3 + 1] = ey;
      emberPos[i * 3 + 2] = ez;
      emberData.push({
        vy: 1.4 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.9,
        phase: Math.random() * Math.PI * 2,
      });
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xff8c28,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberPoints = new THREE.Points(emberGeo, emberMat);
    this.emberData = emberData;
    this.areaGroup.add(this.emberPoints);

    // Weapon cache pickup in the mid-town square
    this._addWeaponCratePickup(5.8, 12, 'organic_rifle', 'ORGANIC RIFLE CACHE');
  }

  update(dt, elapsed) {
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


    // Animate Burning Town sprite flames, flickering lights, smoke, and embers
    if (this.fireFlames.length > 0) {
      for (let i = 0; i < this.fireFlames.length; i++) {
        const f = this.fireFlames[i];
        const flick = Math.sin(elapsed * f.speed + f.phase) * 0.18 + Math.cos(elapsed * f.speed * 1.63 + f.phase) * 0.10;
        const sway = Math.sin(elapsed * (f.speed * 0.55) + f.phase * 1.3) * 0.12;
        f.mesh.scale.set(f.baseW * (1 + flick * 0.28), f.baseH * (1 + flick * 0.55), 1);
        f.mesh.position.set(f.baseX + sway, f.baseY + flick * 0.18, f.baseZ);
        if (f.mesh.material) f.mesh.material.opacity = Math.max(0.25, Math.min(1, f.baseOpacity * (0.88 + flick * 0.55)));
      }
    }
    if (this.fireLights.length > 0) {
      for (let i = 0; i < this.fireLights.length; i++) {
        const fl = this.fireLights[i];
        fl.light.intensity = fl.baseIntensity * (0.86 + 0.18 * Math.sin(elapsed * 9.5 + fl.phase) + 0.08 * Math.sin(elapsed * 21.3 + fl.phase * 2));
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
        const fade = sp.life < 0.18 ? (sp.life / 0.18) : (1 - (sp.life - 0.18) / 0.82);
        sp.mesh.material.opacity = Math.max(0, fade * 0.34);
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
          ePos[i * 3] = (Math.random() - 0.5) * 24;
          ePos[i * 3 + 2] = -26 + Math.random() * 82;
        }
      }
      this.emberPoints.geometry.attributes.position.needsUpdate = true;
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
